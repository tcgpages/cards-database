import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG5"

const card: Card = {
	set: Set,
	name: {
		ja: "ゴースト",
	},

	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [93],
	hp: 70,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [
		{
			cost: ["Colorless", "Colorless"],
			name: {
				ja: "タイムスパイラル",
			},
			effect: {
				ja: "相手が進化したポケモンをプレイしている場合は、1つを選択してコインをひっくり返します。頭の場合は、そのポケモンの最高段階の進化カードを取り外し、相手にそれを彼または彼女のデッキにシャッフルさせます。",
			},
		},
		{
			cost: ["Psychic", "Colorless"],
			name: {
				ja: "出没",
			},
			effect: {
				ja: "防御ポケモンに2つのダメージカウンターを置きます。",
			},
		},
	],

	retreat: 1,

	thirdParty: { tcgplayer: 611761 },
	variants: [
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { tcgplayer: 611761 },
		},
		{
			type: "normal",
			stamp: ["1st edition"],
			thirdParty: { tcgplayer: 611761 },
		},
	],
};

export default card
