import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "リーフィアV",
		'zh-tw': "葉伊布V"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	abilities: [{
		type: "Ability",

		name: {
			ja: "りょくかさいぼう",
			'zh-tw': "綠化細胞"
		},

		effect: {
			ja: "自分の番に1回使えて、使ったなら、自分の番は終わる。自分の山札から草エネルギーを1枚選び、自分のポケモンにつける。そして山札を切る。",
			'zh-tw': "在自己的回合時可使用1次，若使用，則自己的回合結束。從自己的牌庫選擇1張【草】能量卡，附於自己的寶可夢身上。並且重洗牌庫。"
		}
	}],

	attacks: [{
		name: {
			ja: "リーフブレード",
			'zh-tw': "葉刃"
		},

		effect: {
			ja: "コインを1回投げオモテなら、60ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加60點傷害。"
		},

		damage: "90+",
		cost: ["Grass", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587727,
				tcgplayer: 595542,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			foil: "mirror",
			thirdParty: { tcgplayer: 595542 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [470]
}

export default card