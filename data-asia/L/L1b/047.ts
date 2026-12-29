import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ウソッキー" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "おそわれないように きのまねをする。 みずがにがてで あめが ふりだすと いつのまにか すがたを けす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おしたおす" },
			damage: "20×",
			cost: ["Fighting"],
			effect: { ja: "このポケモンについている闘エネルギーの数×20ダメージ。" },
		},
		{
			name: { ja: "じひびき" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670040,
				tcgplayer: 608282,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670040 },
		},
	],
	rarity: "Holo Rare",
	dexId: [185],
}

export default card
