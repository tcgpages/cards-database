import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "カリンの信念",
		'zh-tw': "梨花的信念",
		th: "ความเชื่อมั่นของคาริน"
	},

	illustrator: "Ken Sugimori",
	category: "Trainer",

	effect: {
		ja: "この番、自分の「いちげき」のポケモンが使うワザの、相手のバトルポケモンへのダメージは、相手がすでにとったサイド1枚につき「+20」される。",
		'zh-tw': "在這個回合，自己的「一擊」寶可夢使用的招式，對對手的戰鬥寶可夢造成的傷害，依對手已經獲得的獎賞卡每1張「+20」點。",
		th: "ในเทิร์นนี้ แดเมจของท่าต่อสู้ที่โปเกมอน ฝ่ายเรา ใช้ทำกับโปเกมอนบนตำแหน่งต่อสู้ฝ่ายตรงข้ามจะถูก [+20] ต่อการ์ดรางวัล 1 ใบที่ฝ่ายตรงข้ามหยิบไปแล้ว"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570431 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card