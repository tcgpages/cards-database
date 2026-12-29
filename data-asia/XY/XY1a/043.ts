import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ペロリーム" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "わずかな においでも かぎわける 敏感な きゅうかくを 活かして パティシエの 手伝いを している。" },
	stage: "Stage1",
	evolveFrom: { ja: "ペロッパフ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "スイートベール" },
			effect: { ja: "このポケモンがいるかぎり、妖エネルギーがついている自分のポケモン全員は、特殊状態にならない。（受けている特殊状態は、すべて回復する。）" },
		},
	],

	attacks: [
		{
			name: { ja: "ドレインキッス" },
			damage: 30,
			cost: ["Fairy", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564533,
				tcgplayer: 603121,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564533,
				tcgplayer: 603121,
			},
		},
	],
	rarity: "Rare",
	dexId: [685],
}

export default card
