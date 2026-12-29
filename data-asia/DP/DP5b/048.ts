import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "メタグロス" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "メタングが がったいして うまれた。 ４つの のうを もつ メタグロスは スーパーコンピュータなみの ちのう。" },
	stage: "Stage2",
	evolveFrom: { ja: "メタング" },
	level: 58,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "マグネットリバース" },
			effect: {
				ja: "自分の番に1回使える。コインを1回投げオモテなら、相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "コメットパンチ" },
			damage: 50,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、自分が使う「コメットパンチ」のダメージは「100」になる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698425,
				tcgplayer: 606984,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698425,
				tcgplayer: 606984,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [376],
}

export default card
