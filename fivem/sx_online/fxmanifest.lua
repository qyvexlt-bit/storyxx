fx_version 'cerulean'
game 'gta5'

description 'StoryX: žaidėjų skaičius svetainei'

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server.lua'
}

dependency 'oxmysql'
