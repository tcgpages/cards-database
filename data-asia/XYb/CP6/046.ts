import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ゴースト" },
	illustrator: "Keiji Kinebuchi",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "暗闇で 誰もいないのに 見られているような 気がしたら そこに ゴーストが いるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴース" },
	level: 22,

	attacks: [
		{
			name: { ja: "さいみんじゅつ" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ゆめくい" },
			damage: 80,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンがねむりでないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562502,
				tcgplayer: 606110,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [93],
}

export default card
