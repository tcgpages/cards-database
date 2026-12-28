import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ダグトリオ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "3つの あたまが たがいちがいに うごいて どんなに かたい ちそうも ちか100キロまで ほりすすむ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ディグダ" },
	level: 46,

	attacks: [
		{
			name: { ja: "ワナをほる" },
			cost: ["Fighting", "Colorless"],
			effect: {
				ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、次の相手の番、自分はワザによるダメージや効果を受けず、次の相手の番の終わりに、自分がバトル場にいるなら、相手のベンチポケモン1匹に、ダメージカウンターを6個のせる。",
			},
		},
		{
			name: { ja: "ピットホール" },
			damage: "50+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "相手プレイヤーは、コインを1回投げる。ウラなら、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698847,
				tcgplayer: 605908,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698847,
				tcgplayer: 605908,
			},
		},
	],
	rarity: "Rare",
	dexId: [51],
}

export default card
