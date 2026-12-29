import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "パーモット" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 140,
	types: ["Lightning"],

	description: { ja: "普段は おっとりしているが いざ 戦いになると 電光石火の 身のこなしで 敵を 叩きのめす。" },
	stage: "Stage2",
	evolveFrom: { ja: "パモット" },

	attacks: [
		{
			name: { ja: "マッハボルト" },
			damage: 40,
			cost: ["Lightning"],
		},
		{
			name: { ja: "エレキフィスト" },
			damage: 100,
			cost: ["Lightning", "Lightning"],
			effect: { ja: "相手のベンチポケモン1匹にも、60ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723874,
				tcgplayer: 593329,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [923],
}

export default card
