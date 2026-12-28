import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "キルリア" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 80,
	types: ["Fairy"],

	description: { ja: "トレーナーの 明るい 気持ちが サイコパワーの 源。 楽しい 気分に なると クルクル 踊る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラルトス" },

	attacks: [
		{
			name: { ja: "ひらてうち" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "マジカルショット" },
			damage: 30,
			cost: ["Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598183,
				cardmarket: 468914,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [281],
}

export default card
