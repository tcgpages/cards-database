import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG5"

const card: Card = {
	set: Set,
	name: {
		ja: "タネボー",
	},

	rarity: "Common",
	category: "Pokemon",
	dexId: [273],
	hp: 40,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			cost: ["Colorless"],
			name: {
				ja: "ドローアップ電源",
			},
			effect: {
				ja: "デッキを検索してエネルギーカードを検索し、相手に見せて、手に入れてください。その後、デッキをシャッフルします。",
			},
		},
		{
			cost: ["Grass"],
			name: {
				ja: "連続的なタンブル",
			},
			effect: {
				ja: "尾がなくなるまでコインをひっくり返します。この攻撃は、ヘッド数の10倍のダメージを与えます。",
			},
		},
	],

	retreat: 1,

	thirdParty: { tcgplayer: 611733 },
	variants: [
		{
			type: "normal",
			stamp: ["1st edition"],
			thirdParty: { tcgplayer: 611733 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { tcgplayer: 611733 },
		},
	],
};

export default card
