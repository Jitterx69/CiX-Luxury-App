const { supabase } = require('../config/supabase');

class OrderService {
  // Create new order
  static async createOrder(userId, orderData) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .insert([
          {
            user_id: userId,
            items: orderData.items,
            total_amount: orderData.totalAmount,
            shipping_address: orderData.shippingAddress,
            status: 'pending'
          }
        ])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      throw new Error(`Failed to create order: ${error.message}`);
    }
  }

  // Get user orders
  static async getUserOrders(userId, page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit;
      
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1);

      if (error) throw error;
      return data;
    } catch (error) {
      throw new Error(`Failed to fetch user orders: ${error.message}`);
    }
  }

  // Get order by ID
  static async getOrderById(orderId, userId) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .eq('user_id', userId)
        .single();

      if (error) throw error;
      if (!data) throw new Error('Order not found');
      
      return data;
    } catch (error) {
      throw new Error(`Failed to fetch order: ${error.message}`);
    }
  }

  // Cancel order
  static async cancelOrder(orderId, userId) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .update({ status: 'cancelled' })
        .eq('id', orderId)
        .eq('user_id', userId)
        .select()
        .single();

      if (error) throw error;
      if (!data) throw new Error('Order not found');
      
      return data;
    } catch (error) {
      throw new Error(`Failed to cancel order: ${error.message}`);
    }
  }

  // Get order statistics
  static async getOrderStats(userId) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('status, total_amount')
        .eq('user_id', userId);

      if (error) throw error;

      const stats = {
        total: data.length,
        pending: data.filter(order => order.status === 'pending').length,
        completed: data.filter(order => order.status === 'completed').length,
        cancelled: data.filter(order => order.status === 'cancelled').length,
        totalSpent: data
          .filter(order => order.status === 'completed')
          .reduce((sum, order) => sum + (order.total_amount || 0), 0)
      };

      return stats;
    } catch (error) {
      throw new Error(`Failed to fetch order stats: ${error.message}`);
    }
  }
}

module.exports = OrderService;
