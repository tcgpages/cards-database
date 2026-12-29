import { Card } from "../../../interfaces"
import Set from "../L2-Sh"

const card: Card = {
	set: Set,
	name: { ja: "カイロス" },
	illustrator: "match",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "よるは ツノで じめんをほって なかで ねむる。 あさはやくだと ひふに しめった つちがついている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とつげきホーン" },
			damage: "10+",
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "はさみギロチン" },
			damage: 60,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669104 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669104,
				tcgplayer: 611117,
			},
		},
	],
	rarity: "None",
	dexId: [127],
}

export default card
