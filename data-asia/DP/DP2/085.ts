import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ドードリオ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "しんかのときに ドードーの あたまの どちらかが ぶんれつした ちんしゅ。 じそく 60キロいじょうで はしる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドードー" },
	level: 34,

	attacks: [
		{
			name: { ja: "みだれづき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×10ダメージ。" },
		},
		{
			name: { ja: "トリプルピッキング" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の「進化ポケモン」3匹に、それぞれ30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699079,
				tcgplayer: 605879,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699079,
				tcgplayer: 605879,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [85],
}

export default card
