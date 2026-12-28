import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ジャノビー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "生い茂った 草木の 陰を 潜り抜けて 攻撃を 避ける。 巧みな ムチさばきで 反撃。" },
	stage: "Stage1",
	evolveFrom: { ja: "ツタージャ" },

	attacks: [
		{
			name: { ja: "しぼりとる" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。さらに、そのポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569901,
				tcgplayer: 600883,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569901,
				tcgplayer: 600883,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [496],
}

export default card
