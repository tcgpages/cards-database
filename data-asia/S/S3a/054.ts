import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "マギアナ" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "およそ ５００年前 科学者に よって 作られた。 ソウルハートと 呼ばれる パーツが 本体なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "オーバーホール" },
			cost: ["Metal"],
			effect: { ja: "自分の手札をすべて山札にもどして切る。その後、山札を6枚引く。" },
		},
		{
			name: { ja: "からくりカノン" },
			damage: "10+",
			cost: ["Metal", "Colorless"],
			effect: { ja: "相手のベンチポケモンの数×20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571949 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [801],
}

export default card
