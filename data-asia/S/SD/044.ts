import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ミブリム" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "頭の 突起で 生物の 気持ちを 感じとる。 穏やかな ものにしか 心を 開かない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふむ" },
			damage: 10,
			cost: ["Psychic"],
		},
		{
			name: { ja: "マジカルショット" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481914,
				tcgplayer: 594951,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [856],
}

export default card
