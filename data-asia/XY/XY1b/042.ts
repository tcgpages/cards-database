import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "プリン" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "まるくて 大きい 瞳で 誘いこみ 心地よい 歌を 歌い 相手を 眠らせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "まごころのうた" },
			cost: ["Fairy"],
			effect: { ja: "相手のバトルポケモンについている悪エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564469,
				tcgplayer: 603173,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564469,
				tcgplayer: 603173,
			},
		},
	],
	rarity: "Common",
	dexId: [39],
}

export default card
