import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "メタグロスex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 150,
	types: ["Metal"],
	stage: "Stage2",
	evolveFrom: { ja: "メタング" },
	suffix: "ex",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "マグネティックリドロー" },
			effect: {
				ja: "このパワーは、このポケモンがバトル場にいるなら、自分の番に1回使うことができる。おたがいのプレイヤーは、それぞれ、自分の手札をすべて山札にもどし、切る。その後、それぞれ、自分の山札からカードを4枚引く。このポケモンが特殊状態なら、このパワーを使うことはできない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "スキャンブラスト" },
			damage: 70,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "相手と同じ名前の相手のベンチポケモン全員にも、それぞれ70ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }, { type: "Fighting", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765743 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765743 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [376],
}

export default card
