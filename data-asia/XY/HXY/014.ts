import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "ゲッコウガ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "水を 圧縮して 手裏剣を 作り出す。 高速回転させて 飛ばすと 金属も 真っ二つ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゲコガシラ" },

	attacks: [
		{
			name: { ja: "たたみがえし" },
			damage: 40,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "アクアエッジ" },
			damage: 80,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564567 },
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 606199 },
		},
	],
	rarity: "None",
	dexId: [658],
}

export default card
