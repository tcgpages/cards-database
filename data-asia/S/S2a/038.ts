import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ディグダ" },
	illustrator: "Hideki Ishikawa",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "ディグダが 通ったあとの 大地は ほどよく 耕されて 最高の 畑に なる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 20,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570311 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [50],
}

export default card
