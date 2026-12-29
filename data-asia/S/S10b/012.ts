import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ファイヤー",
		'zh-tw': "火焰鳥"
	},

	illustrator: "Pani Kobayashi",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: {
		ja: "羽ばたくと 翼の 炎が 赤く 美しく きらめく 伝説の 鳥ポケモンの １匹。",
		'zh-tw': "每當牠拍動翅膀，羽毛就會閃爍出美麗的赤紅火焰。是傳說的鳥寶可夢之一。"
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			ja: "フレアシンボル",
			'zh-tw': "閃焰象徵"
		},

		effect: {
			ja: "このポケモンがいるかぎり、自分の炎タイプのたねポケモン（「ファイヤー」をのぞく）が使うワザの、相手のバトルポケモンへのダメージは「+10」される。",
			'zh-tw': "只要這隻寶可夢在場上，自己的【火】屬性的【基礎】寶可夢（「火焰鳥」 除外）使用的招式，對對手的戰鬥寶可夢造成的傷害「+10」點。"
		}
	}],

	attacks: [{
		name: {
			ja: "ほのおのつばさ",
			'zh-tw': "火焰之翼"
		},

		damage: 110,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576713 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [146]
}

export default card