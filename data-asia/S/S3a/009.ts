import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "セレビィ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "時を 超える 力を もつ。 森の 神様として さまざまな 時代に 記録が 残されている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エナジープレス" },
			damage: "30×",
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×30ダメージ。" },
		},
		{
			name: { ja: "アメイジングブルーム" },
			cost: ["Lightning", "Psychic"],
			effect: { ja: "自分のベンチポケモン全員からそれぞれ進化するカードを、自分の山札から1枚ずつ選び、それぞれにのせて進化させる。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571920 },
		},
	],
	regulationMark: "D",
	rarity: "Amazing Rare",
	dexId: [251],
}

export default card
