import { Card } from "../../../interfaces"
import Set from "../Bb"

const card: Card = {
	set: Set,
	name: { ja: "ドンメル" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "せなかの コブの なかで もえる マグマが エネルギーと なって すごい ちからを はっきするのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "フレアボーナス" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札の炎エネルギーを1枚トラッシュ。その後、自分の山札からカードを3枚引く。" },
		},
		{
			name: { ja: "かえん" },
			damage: 40,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669889,
				tcgplayer: 609433,
			},
		},
	],
	rarity: "None",
	dexId: [322],
}

export default card
