import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "デオキシス アタックフォルム" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "いんせきに ふちゃくしていた うちゅうウイルスの ＤＮＡが へんいして うまれた ポケモン。" },
	stage: "Basic",
	level: 50,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "フォルムチェンジ" },
			effect: {
				ja: "自分の番に1回使える。自分の山札から「デオキシス」を1枚選び、このポケモンと入れ替える（ついているカード、ダメージカウンター、受けている特殊状態・効果などは、すべてそのままで、このポケモンは、入れ替えたカードのポケモンになる）。その後、このカードを自分の山札にもどし、山札を切る。この番に、すでに別の「フォルムチェンジ」を使っていたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "サイコブースト" },
			damage: 80,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "次の自分の番、自分が使う「サイコブースト」のダメージは「20」になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698377,
				tcgplayer: 606960,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698377,
				tcgplayer: 606960,
			},
		},
	],
	rarity: "Rare",
	dexId: [386],
}

export default card
