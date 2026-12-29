import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "バイバニラ" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],

	description: { ja: "怒りが 頂点に 達すると 吹雪を 噴き出して 敵も 味方も 氷漬けに する。" },
	stage: "Stage2",
	evolveFrom: { ja: "バニリッチ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "そこびえ" },
			effect: { ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "フロストスマッシュ" },
			damage: 90,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568728 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [584],
}

export default card
