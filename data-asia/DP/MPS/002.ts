import { Card } from "../../../interfaces"
import Set from "../MPS"

const card: Card = {
	set: Set,
	name: { ja: "爆誕のルギア" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "ふえのねに みちびかれ せかいのききをすくうため あらわれる。 うみのかみと よばれている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はかいこうせん" },
			damage: 20,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
		{
			name: { ja: "エアロブラスト" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566542,
				tcgplayer: 613776,
			},
		},
	],
	rarity: "None",
	dexId: [249],
}

export default card
