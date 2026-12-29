import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "デンリュウ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 140,
	types: ["Lightning"],

	description: { ja: "尻尾の 先が 光り輝く。 光は はるか 遠くまで 届き 迷った者の 道標となる。" },
	stage: "Stage2",
	evolveFrom: { ja: "モココ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ビリビリライト" },
			effect: { ja: "相手の「ポケモンEX」を1匹選び、ダメカンを3個のせる。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ギガボルト" },
			damage: "80+",
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。ウラなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562578,
				tcgplayer: 603264,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562578 },
		},
	],
	rarity: "Rare",
	dexId: [181],
}

export default card
