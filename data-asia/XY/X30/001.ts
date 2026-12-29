import { Card } from "../../../interfaces"
import Set from "../X30"

const card: Card = {
	set: Set,
	name: { ja: "プリン" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "まるくて 大きい 瞳で 誘いこみ 心地よい 歌を 歌い 相手を 眠らせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "のしかかり" },
			damage: 20,
			cost: ["Fairy", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564412,
				tcgplayer: 606016,
			},
		},
	],
	rarity: "None",
	dexId: [39],
}

export default card
