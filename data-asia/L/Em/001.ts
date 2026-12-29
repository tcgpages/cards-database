import { Card } from "../../../interfaces"
import Set from "../Em"

const card: Card = {
	set: Set,
	name: { ja: "ムウマ" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねらいうち" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモン1匹に、10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669154,
				tcgplayer: 608723,
			},
		},
	],
	rarity: "None",
	dexId: [200],
}

export default card
