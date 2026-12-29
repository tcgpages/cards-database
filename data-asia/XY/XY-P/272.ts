import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガレックウザEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Colorless"],
	stage: "MEGA",
	evolveFrom: { ja: "レックウザEX" },
	suffix: "EX",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ（デルタ）進化" },
			effect: { ja: "このカードは、最初の自分の番や出したばかりのポケモンからでも、手札から進化できる。" },
		},
	],

	attacks: [
		{
			name: { ja: "エメラルドブレイク" },
			damage: "30×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602176,
				cardmarket: 554078,
			},
		},
	],
	rarity: "Promo",
	dexId: [384],
}

export default card
