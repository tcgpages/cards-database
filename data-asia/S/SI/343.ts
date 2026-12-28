import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "オドシシ",
		'zh-tw': "驚角鹿"
	},

	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "うしろげり",
			'zh-tw': "後踢"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ワイルドダイブ",
			'zh-tw': "瘋狂奇襲"
		},

		effect: {
			ja: "相手のバトルポケモンについているエネルギーの数×30ダメージ。",
			'zh-tw': "造成對手的戰鬥寶可夢身上附加的能量的數量×30點傷害。"
		},

		damage: "30×",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "ツノの 曲がり具合が まわりの 空気の 流れを 微妙に 変え 不思議な 空間を 作り出す。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588053,
				tcgplayer: 595935,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595936 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [234]
}

export default card