import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "レジスチルEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Metal"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "トリプルレーザー" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモンを3匹選び、それぞれに30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "プロテクトチャージ" },
			damage: 80,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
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
				cardmarket: 569108,
				tcgplayer: 601523,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 569108 },
		},
	],
	rarity: "Rare",
	dexId: [379],
}

export default card
