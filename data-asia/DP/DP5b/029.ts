import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "デオキシス ディフェンスフォルム" },
	illustrator: "Kazuaki Aihara",
	category: "Pokemon",
	hp: 100,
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
			name: { ja: "サイコディフェンス" },
			damage: 40,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、自分はワザの効果を受けず、自分が受けるワザのダメージは「-20」される。" },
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
				cardmarket: 698380,
				tcgplayer: 606961,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698380,
				tcgplayer: 606961,
			},
		},
	],
	rarity: "Rare",
	dexId: [386],
}

export default card
