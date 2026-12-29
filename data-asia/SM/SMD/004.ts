import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "ハギギシリ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "頭の 突起から サイコパワーを 放つとき とても 耳障りな 歯ぎしりの 音が あたりに 響く。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スプラッシュ" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 561345,
				tcgplayer: 598633,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [779],
}

export default card
