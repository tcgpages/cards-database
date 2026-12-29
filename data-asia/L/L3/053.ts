import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ココドラ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "からだを おおう はがねの よろいは しんかするとき ポロリと はがれおち あたらしい よろいが つくられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "やまをたべる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から1枚トラッシュ。その後、このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "がちんこ" },
			damage: 30,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668838,
				tcgplayer: 608429,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668838 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668838,
				tcgplayer: 608510,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668838 },
		},
	],
	rarity: "Common",
	dexId: [304],
}

export default card
