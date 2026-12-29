import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "カイリュー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: { ja: "ひろい うみの どこかに すみかが あると いわれている。なんぱした ふねを りくまで みちびいてくれる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハクリュー" },
	level: 61,

	attacks: [
		{
			name: { ja: "はかいこうせん" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
		{
			name: { ja: "りゅうせいぐん" },
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の場のポケモン全員に対して、それぞれ1回ずつコインを投げ、オモテが出たポケモン全員に、それぞれ50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698502,
				tcgplayer: 606896,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 698502 },
		},
	],
	rarity: "Holo Rare",
	dexId: [149],
}

export default card
