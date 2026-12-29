import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ジュナイパー" },
	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "翼に 仕込まれた 矢羽根を 弓矢のように つがえて 放つ。 狙った 的は 外さない。" },
	stage: "Stage2",
	evolveFrom: { ja: "フクスロー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "みつりんめいさい" },
			effect: { ja: "このポケモンは、相手の「ポケモンV・GX」からワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "スプリットアロー" },
			damage: 90,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568713 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [724],
}

export default card
