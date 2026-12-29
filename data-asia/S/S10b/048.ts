import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "メルメタルVMAX",
		'zh-tw': "美錄梅塔VMAX"
	},

	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 330,
	types: ["Metal"],
	stage: "VMAX",

	attacks: [{
		name: {
			ja: "キョダイパンツァー",
			'zh-tw': "超極巨鋼甲重拳"
		},

		effect: {
			ja: "このワザを使うためのエネルギーより、多くついている鋼エネルギーの数×60ダメージ追加。追加できるダメージは鋼エネルギー2個ぶんまで。",
			'zh-tw': "與使用這個招式所需的能量相比，增加身上多附的【鋼】能量的數量×60點傷害。可增加的傷害數值為最多2個【鋼】能量。"
		},

		damage: "160+",
		cost: ["Metal", "Metal", "Metal"]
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
	regulationMark: "F",
	evolveFrom: { ja: "メルメタルV" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576704 },
			languages: ["ja"],
		},
	],
	rarity: "Holo Rare VMAX",
	dexId: [809]
}

export default card