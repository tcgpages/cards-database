import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "タテトプス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "およそ 1おくねんまえに みつりんで くらしていた ポケモン。 かおの ひふが ひじょうに かたい。" },
	stage: "Stage1",
	evolveFrom: { ja: "たての化石" },
	level: 26,

	attacks: [
		{
			name: { ja: "かたいかお" },
			damage: 20,
			cost: ["Metal", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザによるダメージは、「-20」される。" },
		},
		{
			name: { ja: "シールドアタック" },
			damage: "40+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699102,
				tcgplayer: 605853,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699102,
				tcgplayer: 605853,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [410],
}

export default card
