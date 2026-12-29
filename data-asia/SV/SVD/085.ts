import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "メルメタルex",
		'zh-tw': "美錄梅塔ex"
	},

	illustrator: "PLANETA Igarashi",
	category: "Pokemon",
	hp: 300,
	types: ["Metal"],
	stage: "Stage1",
	suffix: "EX",

	attacks: [{
		name: {
			ja: "きんぞくきゅうしゅう",
			'zh-tw': "金屬吸收"
		},

		effect: {
			ja: "自分の山札から「基本鋼エネルギー」を2枚まで選び、このポケモンにつける。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇最多2張「基本【鋼】能量」卡，附於這隻寶可夢身上。並且重洗牌庫。"
		},

		cost: ["Metal"]
	}, {
		name: {
			ja: "フルメタルナックル",
			'zh-tw': "全金屬關節"
		},

		effect: {
			ja: "このポケモンについている鋼エネルギーの数×30ダメージ追加。",
			'zh-tw': "增加這隻寶可夢身上附加的【鋼】能量的數量×30點傷害。"
		},

		damage: "90+",
		cost: ["Colorless", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 4,
	regulationMark: "G",
	evolveFrom: { ja: "メルタン" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 721143 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [809]
}

export default card