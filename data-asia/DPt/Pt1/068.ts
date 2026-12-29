import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ベロベルト" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ベロリンガ" },
	level: 52,

	attacks: [
		{
			name: { ja: "せきばらい" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、40ダメージ。ダメージを与える前に、そのポケモンについている「トレーナー」を、すべてトラッシュ。" },
		},
		{
			name: { ja: "ボディープレス" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにし、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678668,
				tcgplayer: 607074,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678668,
				tcgplayer: 607074,
			},
		},
	],
	rarity: "Rare",
	dexId: [463],
}

export default card
