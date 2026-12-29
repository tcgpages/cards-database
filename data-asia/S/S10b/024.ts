import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "フリーザー",
		'zh-tw': "急凍鳥"
	},

	illustrator: "Jiro Sasumo",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: {
		ja: "青く 美しい 羽根は 氷で できていると 言われている。 長い 尾を たなびかせ 雪山を 飛ぶ。",
		'zh-tw': "藍色的美麗羽毛據說是由冰構成的。會搖曳著長長的尾巴飛過雪山。"
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			ja: "アイスシンボル",
			'zh-tw': "冰之象徵"
		},

		effect: {
			ja: "このポケモンがいるかぎり、自分の水タイプのたねポケモン（「フリーザー」をのぞく）が使うワザの、相手のバトルポケモンへのダメージは「+10」される。",
			'zh-tw': "只要這隻寶可夢在場上，自己的【水】屬性的【基礎】寶可夢（「急凍鳥」 除外）使用的招式，對對手的戰鬥寶可夢造成的傷害「+10」點。"
		}
	}],

	attacks: [{
		name: {
			ja: "フリーズウインド",
			'zh-tw': "凍凝之風"
		},

		damage: 110,
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576664 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [144]
}

export default card