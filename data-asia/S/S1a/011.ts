import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "タルップル" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "甘い りんごを 食べて 進化。 体から 甘い においを だして 餌の 虫ポケモンを 引き寄せる。" },
	stage: "Stage1",
	evolveFrom: { ja: "カジッチュ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "おいしいかおり" },
			effect: { ja: "自分の番に1回使える。コインを1回投げオモテなら、相手のベンチのたねポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ソーラービーム" },
			damage: 70,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570194 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [842],
}

export default card
