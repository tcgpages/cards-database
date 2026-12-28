import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "メタング" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "２ひきの ダンバルが がったいした。 はがねの ボディは ジェットきと しょうとつしても きずつかない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダンバル" },
	level: 24,

	attacks: [
		{
			name: { ja: "こうそくいどう" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "メタルクロー" },
			damage: 50,
			cost: ["Metal", "Colorless", "Colorless"],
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
				cardmarket: 698424,
				tcgplayer: 606985,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698424,
				tcgplayer: 606985,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [375],
}

export default card
