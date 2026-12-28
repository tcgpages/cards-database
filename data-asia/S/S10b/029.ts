import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "サンダー",
		'zh-tw': "閃電鳥"
	},

	illustrator: "Yuya Oka",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: {
		ja: "電気を 自在に 操る。 真っ黒な 雷雲の 中に 巣があると 言い伝えられている。",
		'zh-tw': "能夠自在地操縱雷電。相傳牠的巢穴就在烏黑的雷雲之中。"
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			ja: "エレキシンボル",
			'zh-tw': "電氣象徵"
		},

		effect: {
			ja: "このポケモンがいるかぎり、自分の雷タイプのたねポケモン（「サンダー」をのぞく）が使うワザの、相手のバトルポケモンへのダメージは「+10」される。",
			'zh-tw': "只要這隻寶可夢在場上，自己的【雷】屬性的【基礎】寶可夢（「閃電鳥」 除外）使用的招式，對對手的戰鬥寶可夢造成的傷害「+10」點。"
		}
	}],

	attacks: [{
		name: {
			ja: "ライトニングボール",
			'zh-tw': "雷電球"
		},

		damage: 110,
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576749 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [145]
}

export default card