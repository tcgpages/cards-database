import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "キュウコン" },
	illustrator: "Toshinao Aoki",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "しんぴのまもり" },
			effect: { ja: "このポケモンは、相手のポケモンexのワザによるダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加する。" },
		},
		{
			name: { ja: "おにび" },
			damage: 50,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 783925,
				tcgplayer: 612497,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 783925 },
		},
	],
	rarity: "Holo Rare",
	dexId: [38],
}

export default card
