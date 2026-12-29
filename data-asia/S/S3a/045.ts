import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "フォレトス" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "獲物を 呑み込む 一瞬だけ カラの 中身が 現れるが その 姿を 見た者は まだいない。" },
	stage: "Stage1",
	evolveFrom: { ja: "クヌギダマ" },

	attacks: [
		{
			name: { ja: "とっしん" },
			damage: 120,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
		{
			name: { ja: "あいうちボンバー" },
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "おたがいのバトルポケモンをきぜつさせる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571935 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [205],
}

export default card
