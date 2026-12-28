import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ダークライ" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "人々を 深い 眠りに 誘い 夢を 見せる 能力を 持つ。 新月の 夜に 活動する。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ダークガード" },
			effect: { ja: "このポケモンに悪エネルギーがついているなら、このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "やみのらせん" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている悪エネルギーの数×20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570322 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [491],
}

export default card
