import { Card } from "../../../interfaces"
import Set from "../SGG"

const card: Card = {
	set: Set,
	name: { ja: "ヘルガー" },
	illustrator: "Uta",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],

	description: { ja: "不気味な 遠吠えが 特徴。 昔の 人は 地獄 からの 使いと 考え 恐れていた。" },
	stage: "Stage1",
	evolveFrom: { ja: "デルビル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "いちげきのほうこう" },
			effect: {
				ja: "自分の番に1回使える。自分の山札から「いちげきエネルギー」を1枚選び、自分の「いちげき」のポケモンにつける。そして山札を切る。その後、つけたポケモンにダメカンを2個のせる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "やみのキバ" },
			damage: 50,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564242,
				tcgplayer: 593916,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [229],
}

export default card
