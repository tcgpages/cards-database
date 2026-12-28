import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドス" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "むかし いくさに なるたびに ギャラドスが あらわれ あちこちを ひのうみに していった という。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイキング" },

	attacks: [
		{
			name: { ja: "あばれる" },
			damage: "30+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。ウラなら、このポケモンにも20ダメージ。" },
		},
		{
			name: { ja: "ヘビーストーム" },
			damage: 70,
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608551,
				cardmarket: 566069,
			},
		},
	],
	rarity: "Promo",
	dexId: [130],
}

export default card
