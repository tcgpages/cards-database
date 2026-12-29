import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ゴースト" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "どんな ものでも すりぬけられる。かべの なかに もぐりこんで あいての ようすを かんさつする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴース" },
	level: 32,

	attacks: [
		{
			name: { ja: "さいみんじゅつ" },
			cost: ["Psychic"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "ゆめくい" },
			damage: 60,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "相手がねむりでないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [93],
}

export default card
