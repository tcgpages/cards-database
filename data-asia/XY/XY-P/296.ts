import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ルイージピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "緑の 帽子が お気に入り。 まめな 性格で 帽子は 手洗いと 決めている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "コインあつめ" },
			cost: ["Lightning"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数ぶん、自分の山札を引く。" },
		},
		{
			name: { ja: "スーパーダッシュ" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 602200 },
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
