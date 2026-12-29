import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "デスマス" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "持っている マスクは デスマスが 人間だった ときの 顔。 たまに 見つめては 泣いている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おどろかす" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手の手札からオモテを見ないで1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569270,
				tcgplayer: 601432,
			},
		},
	],
	rarity: "Common",
	dexId: [562],
}

export default card
