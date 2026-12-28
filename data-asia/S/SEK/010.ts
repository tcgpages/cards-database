import { Card } from "../../../interfaces"
import Set from "../SEK"

const card: Card = {
	set: Set,
	name: { ja: "ウッウ" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "食いしん坊で エサの サシカマスを 丸飲みするが たまに 間違えて ほかの ポケモンに 食らいつく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はきだしショット" },
			cost: ["Water", "Water"],
			effect: { ja: "相手のベンチポケモン1匹に、50ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523765,
				tcgplayer: 594268,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [845],
}

export default card
