import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ニンフィアVMAX",
		'zh-tw': "仙子伊布VMAX"
	},

	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 310,
	types: ["Psychic"],
	stage: "VMAX",

	attacks: [{
		name: {
			ja: "プレシャスタッチ",
			'zh-tw': "貴重之觸"
		},

		effect: {
			ja: "自分の手札からエネルギーを1枚選び、自分のベンチポケモンにつける。その後、そのポケモンのHPを「120」回復する。",
			'zh-tw': "從自己的手牌選擇1張能量卡，附於自己的備戰寶可夢身上。然後，將那隻寶可夢恢復「120」HP。"
		},

		cost: ["Psychic"]
	}, {
		name: {
			ja: "ダイハーモニー",
			'zh-tw': "極巨和諧"
		},

		effect: {
			ja: "自分のベンチポケモンのタイプの数×30ダメージ追加。",
			'zh-tw': "增加自己的備戰寶可夢的屬性種類的數量×30點傷害。"
		},

		damage: "70+",
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "ニンフィアV" },
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 587902,
				tcgplayer: 595752,
			},
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [700]
}

export default card