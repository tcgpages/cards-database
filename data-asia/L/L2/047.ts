import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ハガネール" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 140,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "イワーク" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "パーフェクトメタル" },
			effect: { ja: "このポケモンは特殊状態にならない。" },
		},
	],

	attacks: [
		{
			name: { ja: "エナジーストリーム" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュのエネルギーを1枚、このポケモンにつける。" },
		},
		{
			name: { ja: "ガイアクラッシュ" },
			damage: 100,
			cost: ["Metal", "Metal", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、場に出ている「スタジアム」をトラッシュしてよい。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669049,
				tcgplayer: 608841,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669049 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669049 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669049 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [208],
	suffix: "Prime",
}

export default card
