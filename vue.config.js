const path = require('path')
const CopyWebpackPlugin = require('copy-webpack-plugin')

module.exports = {
  configureWebpack: {
    plugins: [
      new CopyWebpackPlugin([
        {
          from: path.join(__dirname, 'src/cloudfunctions'),
          to: path.join(
            __dirname,
            'dist',
            process.env.NODE_ENV === 'production' ? 'build' : 'dev',
            'mp-weixin',
            'cloudfunctions'
          )
        }
      ])
    ]
  },
  devServer: {
    host: '0.0.0.0',
    port: '8080',
    // eslint-disable-next-line global-require
    after: require('./mock/mock-server')
  }
}
