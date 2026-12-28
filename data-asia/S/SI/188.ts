import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ゴルーグV",
		'zh-tw': "泥偶巨人V"
	},

	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 220,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "メガトンパンチ",
			'zh-tw': "百萬噸重拳"
		},

		damage: 80,
		cost: ["Psychic", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "リワインドビーム",
			'zh-tw': "倒轉光束"
		},

		effect: {
			ja: "相手の進化しているバトルポケモンから、「進化カード」を1枚はがして退化させる。はがしたカードは、相手の手札にもどす。",
			'zh-tw': "從對手的進化的戰鬥寶可夢身上，移除1張「進化卡」使其退化。將移除的卡放回對手的手牌。"
		},

		damage: 180,
		cost: ["Psychic", "Psychic", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587898,
				tcgplayer: 595748,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [623]
}

export default card